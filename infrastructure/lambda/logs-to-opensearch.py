import json
import gzip
import base64
import boto3
from datetime import datetime
import os
from urllib.parse import urlparse
import urllib3
from botocore.auth import SigV4Auth
from botocore.awsrequest import AWSRequest

http = urllib3.PoolManager()

OPENSEARCH_ENDPOINT = os.environ['OPENSEARCH_ENDPOINT']
REGION = 'us-east-1'

def sign_request(method, url, body):
    """Sign request with AWS SigV4"""
    session = boto3.Session()
    credentials = session.get_credentials()
    
    request = AWSRequest(method=method, url=url, data=body, headers={'Content-Type': 'application/json'})
    SigV4Auth(credentials, 'es', REGION).add_auth(request)
    
    return dict(request.headers)

def lambda_handler(event, context):
    compressed_payload = base64.b64decode(event['awslogs']['data'])
    uncompressed_payload = gzip.decompress(compressed_payload)
    log_data = json.loads(uncompressed_payload)
    
    for log_event in log_data['logEvents']:
        try:
            message = log_event['message']
            timestamp = datetime.fromtimestamp(log_event['timestamp'] / 1000.0).isoformat()
            
            document = {
                'timestamp': timestamp,
                'message': message,
                'logGroup': log_data['logGroup'],
                'logStream': log_data['logStream']
            }
            
            index_name = f"appsync-logs-{datetime.now().strftime('%Y.%m.%d')}"
            url = f"https://{OPENSEARCH_ENDPOINT}/{index_name}/_doc"
            body = json.dumps(document)
            
            # Sign the request
            headers = sign_request('POST', url, body)
            
            response = http.request('POST', url, body=body, headers=headers)
            print(f"Sent log to OpenSearch: {response.status}")
            
        except Exception as e:
            print(f"Error: {str(e)}")
            continue
    
    return {'statusCode': 200}

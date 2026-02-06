
import http from 'http';

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/posts/all',
  method: 'GET',
};

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  console.log(`HEADERS: ${JSON.stringify(res.headers)}`);
  
  let chunks: Buffer[] = [];
  res.on('data', (chunk) => {
    chunks.push(chunk);
  });
  
  res.on('end', () => {
    const body = Buffer.concat(chunks).toString('utf8');
    // Log a snippet to see accents
    const snippet = body.substring(0, 2000); 
    console.log('BODY SNIPPET:', snippet);
    
    if (snippet.includes('Découverte')) {
        console.log("SUCCESS: Found 'Découverte'");
    } else {
        console.log("FAILURE: Did not find 'Découverte'. Found:", snippet.match(/D.couverte/));
    }
  });
});

req.on('error', (e) => {
  console.error(`problem with request: ${e.message}`);
});

req.end();

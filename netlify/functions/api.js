const https = require('https');

const GAS_URL = 'https://script.google.com/macros/s/AKfycbwUcKJGwTMLTGP0PSNkQwJlZm8Dvn_ov2ipk_dJLIfdXOoL-re1iDhAO9hOkKona_w/exec';

exports.handler = async function(event) {
  const params = event.queryStringParameters || {};
  const query = Object.keys(params).map(k => k + '=' + encodeURIComponent(params[k])).join('&');
  const url = GAS_URL + (query ? '?' + query : '');

  try {
    const data = await fetch(url).then(r => r.text());
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: data
    };
  } catch(err) {
    return {
      statusCode: 500,
      body: JSON.stringify({error: err.toString()})
    };
  }
};

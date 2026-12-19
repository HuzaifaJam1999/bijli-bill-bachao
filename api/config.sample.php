<?php
// Copy this file to config.php (same folder) and paste your free Gemini key from https://aistudio.google.com/apikey
// config.php is ignored by git and blocked from the web by .htaccess.
return [
  'gemini_api_key' => 'PASTE_YOUR_KEY_HERE',
  'model' => 'gemini-flash-latest',
  'rate_limit' => 12, // bills per visitor per 10 minutes
];

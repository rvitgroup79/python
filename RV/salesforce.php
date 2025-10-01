<?php

// error_reporting(E_ALL);

// ini_set('ignore_repeated_errors', TRUE); // always use TRUE

// ini_set('display_errors', true); // Error/Exception display, use FALSE only in production environment or real server. Use TRUE in development environment

// ini_set('log_errors', TRUE); // Error/Exception file logging engine.

$url = 'https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8';

//your POST data
$fields = array(
	'debug'       => 0, // set to 1 to active debug mode
	'debugEmail'  => 'cmsexperts@rvtechnologies.com',
	'first_name'  => $_POST["username"],
	'email'       => $_POST["usernmail"],
	'phone'       => $_POST["phone"],
	'description' => $_POST["content"],
   'oid' => '00D2v000000XcCN',
   'retURL' => urlencode('/'));

$fields_string = '';

//url-ify the data for the POST
foreach($fields as $key => $value) {
    $fields_string .= $key.'='.$value.'&';
}

$fields_string = rtrim($fields_string,'&');

//open connection
$ch = curl_init();

//set the url, number of POST vars, POST data
curl_setopt($ch,CURLOPT_URL,$url);
curl_setopt($ch,CURLOPT_POST,count($fields));
curl_setopt($ch,CURLOPT_POSTFIELDS,$fields_string);

curl_setopt($ch,CURLOPT_SSL_VERIFYPEER, FALSE);
curl_setopt($ch,CURLOPT_RETURNTRANSFER, TRUE);
curl_setopt($ch,CURLOPT_FOLLOWLOCATION, TRUE);

//execute post
$result = curl_exec($ch);

//close connection
curl_close($ch);

?>
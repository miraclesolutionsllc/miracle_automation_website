<?php
// Enable error reporting for debugging
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Log incoming POST data for debugging
file_put_contents('log.txt', "POST Data:\n" . print_r($_POST, true), FILE_APPEND);

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $recaptcha_secret = '6LeDlakqAAAAAO_XxBU5muzAYnpwi0OcH4msx2Zy'; // Replace with your Secret Key
    $recaptcha_response = $_POST['g-recaptcha-response'];

    // Check if reCAPTCHA response exists
    if (empty($recaptcha_response)) {
        file_put_contents('log.txt', "Error: Missing g-recaptcha-response.\n", FILE_APPEND);
        die('CAPTCHA response missing.');
    }

    // Verify the token with Google
    $response = file_get_contents("https://www.google.com/recaptcha/api/siteverify?secret=$recaptcha_secret&response=$recaptcha_response");
    $response_keys = json_decode($response, true);

    // Log the response from Google for debugging
    file_put_contents('log.txt', "Google reCAPTCHA Response:\n" . print_r($response_keys, true), FILE_APPEND);

    if (!$response_keys['success'] || $response_keys['score'] < 0.25) {
        file_put_contents('log.txt', "Error: CAPTCHA verification failed.\n", FILE_APPEND);
        die('CAPTCHA verification failed. Please try again.');
    }

    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $phone = trim($_POST['phone']);
    $message = htmlspecialchars($_POST['message']);
    $ip_address = $_SERVER['REMOTE_ADDR']; // Retrieve the sender's IP address

    if (empty($name)) {
        echo "Name cannot be blank.";
        exit;
    }

    if (strlen($message) < 10) {
        echo "Message must be at least 10 characters long.";
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)){
        echo "Invalid email provided.";
        exit;
    }

    $to = "navodaya@miracleautomation.org";
    $subject = "New Contact Form Submission";
    $body = "Name: $name\nEmail: $email\nIP: $ip_address\nPhone: $phone\nMessage:\n$message";

    $headers = "From: contact@miracleautomation.org";

    if (mail($to, $subject, $body, $headers)) {
        echo "Message sent successfully! Someone should get back to you shortly.";
    } else {
        echo "Failed to send the message.";
    }
}
?>

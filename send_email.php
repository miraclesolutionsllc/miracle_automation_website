<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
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

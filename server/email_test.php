<?php
// Simple email test

$to = "ganeshkale030303@gmail.com";
$subject = "Test Email from T-IMOEXO";
$message = "This is a test email to verify that the email functionality is working correctly.";
$headers = "From: ganeshkale030303@gmail.com\r\n";
$headers .= "Reply-To: ganeshkale030303@gmail.com\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $message, $headers)) {
    echo "Test email sent successfully!";
} else {
    echo "Failed to send test email.";
}
?>
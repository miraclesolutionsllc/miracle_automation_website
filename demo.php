<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Request a demo - Miracle Automation</title>
    <link rel="icon" type="image/x-icon" href="images/favicon_io/favicon.ico">
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <?php include 'includes/header.html'; ?>

    <section class="demo">
        <div class="container">
            <h1>Request a Demo</h1>
            <p class="demo-intro">We'd love to hear from you! Whether you have business needs, 
                require additional information about our services, or have any inquiries, please feel 
                free to reach out. Our team is here to assist you and ensure your needs are met 
                promptly and professionally.
            </p>
            <form action="send_email.php" method="POST" class="contact-form">
                <div class="form-group">
                    <label for="name">Name:</label>
                    <input type="text" id="name" name="name" required>
                </div>
                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="phone">Phone Number:</label>
                    <input type="tel" id="phone" name="phone" pattern="[0-9]{10}" title="10 digits" required>
                </div>
                <div class="form-group">
                    <label for="company">Company Name:</label>
                    <input type="text" id="company" name="company">
                </div>
                <div class="form-group">
                    <label for="message">Message:</label>
                    <textarea id="message" name="message" rows="20" required></textarea>
                </div>
                <button type="submit" class="btn-primary">Send Message</button>
            </form>
        </div>
    </section>
   
    <?php include 'includes/footer.html'; ?>
</body>
</html>
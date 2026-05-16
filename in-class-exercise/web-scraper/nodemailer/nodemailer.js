let transporter = nodeMailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: 'test@gmail.com',
        pass: 'xxxx'
    }
})

let mailOptions = {
    from: '"Joe"',
    to: 'test@getMaxListeners.com',
    subject: 'Test Subject',
    text: 'Hello There',
    html: '<p> Hello </p>'
}

transporter.sendMain(data[, callback]);
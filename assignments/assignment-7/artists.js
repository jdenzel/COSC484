
const axios = require('axios');
const cheerio = require('cheerio');
const nodeMailer = require('nodemailer')
const credentials = require('./credentials.json');
const targetArtists = process.argv.slice(2);


if (targetArtists.length === 0) {
    console.log("No Artists in argument");
    process.exit();
}

let outputList = [];

let subject = "Your artists are: ";
if (targetArtists.length > 1) { 
    subject = subject + targetArtists.slice(0, -1).join(", ") + ", and " + targetArtists[targetArtists.length - 1];
} else {
    if (targetArtists.length === 1) {
        subject += targetArtists.toString(); 
    }
}
console.log(subject);


axios.get('https://www.popvortex.com/music/charts/top-rap-songs.php') 
    .then((response) => {
        var $ = cheerio.load(response.data);

        $("p.title-artist").slice(0, 25).each(function() {
            let title = $(this).find("cite.title").text();
            let artist = $(this).find("em.artist").text();

            targetArtists.forEach((target) => {
                if(artist.toLowerCase().includes(target.toLowerCase())) {
                    let output = `<b>${artist}</b>: <i>${title}</i>`;
                    outputList.push(output);
                    
                }
            });
        });
        console.log(outputList);
        
        let transporter = nodeMailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
                user: credentials.sender_email,
                pass: credentials.sender_password
            }
        })

        let mailOptions = {
            from: credentials.from,
            to: credentials.to,
            subject: subject,
            text: subject,
            html: outputList.join('<br>')
        }

        transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return console.log(error);
        }
        console.log(info.response);
        });

    })
    .catch((error) => {
        console.error('error', error)
    });


const nodemailer = require('nodemailer');


class MailService {
    constructr(){
        try{
            const mailSvc = {
                port:
                host: ,
                auth: {
                    user: ,
                    pass: 
                }
            }
        }catch(exception){
            throw({
                code: 422,
                message: "Failed connecting mail server..",
                status: "FAILED__CONNECTION"
            })
        }
    }

    
}

const mailSvc = new MailService();
module.exports = mailSvc;
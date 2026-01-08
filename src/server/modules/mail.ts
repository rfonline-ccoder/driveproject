import nodemailer from "nodemailer"

export class Mail {
    private static transporter = nodemailer.createTransport({
        host: "smtp.resend.com",
        port: 465,
        secure: true,
        auth: {
            user: "resend",
            pass: "re_bxXdXLan_PCVE1LsE7KNsCsk5omUjmrJq"
        }
    });
    static sendMail(fromName: string, to: string, subject: string, text: string){
        this.transporter.sendMail({
            //from: `${fromName} <no-reply@onyx-gta.ru>`, // sender address
            from: "no-reply@gta5onyx.com", // sender address
            to, // list of receivers
            subject, // Subject line
            text: text, // plain text body
            //html: "<b>Hello world?</b>" // html body
        });
    }
}

// import { Resend } from 'resend';

// export class Mail {
//   private static resend = new Resend('re_bxXdXLan_PCVE1LsE7KNsCsk5omUjmrJq');

//   static async sendMail(fromName: string, to: string, subject: string, text: string) {
//     try {
//       const data = await this.resend.emails.send({
//         from: `${fromName} <no-reply@gta5onyx.com>`,
//         to: [to],
//         subject,
//         text,
//       });

//       console.log(data);
//     } catch (error) {
//       console.error(error);
//     }
//   }
// }

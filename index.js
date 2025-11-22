
const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();

const sgMail = require("@sendgrid/mail");
sgMail.setApiKey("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");

exports.sendEmail = functions.https.onRequest(async (req,res)=>{
    try{
        const id = req.body.id;
        const snap = await db.collection("payments").doc(id).get();
        const p = snap.data();

        const msg = {
            to: "lkarecebedor@gmail.com",
            from: "no-reply@lka-store.com",
            subject: "Novo Pedido Recebido",
            text: `ID: ${id}\nProduto: ${p.productName}\nPreço: R$${p.price}`
        };

        await sgMail.send(msg);
        res.send({success:true});
    }catch(err){
        console.error(err);
        res.status(500).send({success:false});
    }
});

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const PORT = process.env.PORT || 9000;

const app = express();

app.use(cors());
app.use(express.json());

app.post("/sendmail", (req, res) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "arnavsawant850@gmail.com",
      pass: "xbvwmexqmilbeuor"
    }
  });

  let name = req.body.name;
  let phone = req.body.phone;
  let doubt = req.body.doubt;

  console.log(name + " " + phone + " " + doubt);

  let mailOptions = {
    from: "arnavsawant850@gmail.com",
    to: "arnav.xavier123@gmail.com",
    subject: "Doubt from " + name,
    text: "Name = " + name + "\nPhone = " + phone + "\nDoubt = " + doubt
  };

  transporter.sendMail(mailOptions)
    .then((response) => {
      res.send("we will get back to you");
    })
    .catch((error) => {
      console.log("mail issue " + error);
      res.status(500).send("Some issue Try Later");
    });
});

app.listen(PORT, () => {
  console.log("ready to serve @ 9000");
});

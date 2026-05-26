const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator"); 

router.get("/", (req, res) => {
      res.render("pages/index",{"resultado":null, "erros":null, "valores":{"idade":"digite sua idade"}});  
});


router.post(
    "/classificar",
    
    body("idade").isInt().withMessage("A idade deve ser um número inteiro"),
    (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.render("pages/index", {"resultado":null, "erros":errors, "valores":{"idade":req.body.idade}});
    }

    let idade = parseInt(req.body.idade);

    let categoria;
    if(idade >= 5 && idade <= 7){
        categoria = "Infantil A";
    } else if(idade >= 8 && idade <= 10){
        categoria = "Infantil B";
    } else if(idade >= 11 && idade <= 13){
        categoria = "Juvenil A";
    } else if(idade >= 14 && idade <= 17){
        categoria = "Juvenil B";
    } else if(idade >= 18){
        categoria = "Senior";
    } else {
        categoria = "Não classificada";
    }

    let objJson = {"categoria":categoria};

    res.render("pages/index", {"resultado":objJson,"valores":{"idade":req.body.idade}, "erros":null});

    }
);


module.exports = router;

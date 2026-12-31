function fit(){document.querySelector('main').style.transform='translate(-50%,-50%) scale('+Math.min(1,innerWidth/1000,innerHeight/500)+')'}
onresize=fit;fit();

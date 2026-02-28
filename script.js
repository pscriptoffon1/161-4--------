function animateAll(){
function f8(){
    $('.shape8').animate({
        top: '100px',
        left: '100px',
        transition: '1s'
    });
}
setTimeout(f8, 1000);

function f88(){
    $('.shape8').css({
        top: '150px',
        left: '150px',
        transition: '0s'

    });
}
setTimeout(f88, 2600);

function f1(){
    $('.shape1').animate({
        top: '150px',
        left: '150px',
        transition: '1s'
    });
}
setTimeout(f1, 1000);
function f11(){
    $('.shape1').css({
        top: '100px',
        left: '199.5px',
        transition: '0s'

    });
}
setTimeout(f11, 2600);

function f4(){
    $('.shape4').animate({
        top: '100px',
        left: '199.5px',
        transition: '1s'
    });
}
setTimeout(f4, 1000);
function f44(){
    $('.shape4').css({
        top: '50px',
        left: '150px',
        transition: '0s'

    });
}
setTimeout(f44, 2600);


function f2(){
    $('.shape2').animate({
        top: '50px',
        left: '150px',
        transition: '1s'
    });
}
setTimeout(f2, 1000);

function f22(){
    $('.shape2').css({
        top: '0px',
        left: '100px',
        transition: '0s'
    });
}
setTimeout(f22, 2600);

function f3(){
    $('.shape3').animate({
        top: '0',
        left: '100px',
        transition: '1s'
    });
}
setTimeout(f3, 1000);
function f33(){
    $('.shape3').css({
        top: '50px',
        left: '50px',
        transition: '0s'
    });
}
setTimeout(f33, 2600);

function f5(){
    $('.shape5').animate({
        top: '50px',
        left: '50px',
        transition: '1s'
    });
}
setTimeout(f5, 1000);

function f55(){
    $('.shape5').css({
        top: '100px',
        left: '0px',
        transition: '0s'
    });
}
setTimeout(f55, 2600);

function f7(){
    $('.shape7').animate({
        top: '100px',
        left: '0',
        transition: '1s'
    });
}
setTimeout(f7, 1000);
function f77(){
    $('.shape7').css({
        top: '150px',
        left: '50px',
        transition: '0s'
    });
}
setTimeout(f77, 2600);

function f6(){
    $('.shape6').animate({
        top: '150px',
        left: '50px',
        transition: '1s'
    });
}
setTimeout(f6, 1000);
function f66(){
    $('.shape6').css({
        top: '100px',
        left: '100px',
        transition: '0s'
    });
}
setTimeout(f66, 2600);
}
setInterval(animateAll, 2700);




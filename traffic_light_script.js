let redLight = $(".red-light").hasClass("active");
let yellowLight = $(".yellow-light").hasClass("off");
let greenLight = $(".green-light").hasClass("off");

$(document).ready(function(){
    $("#light-change").click(function(){
        if (redLight.hasClass("active")) {
            redLight.removeClass("active").addClass("off");
            greenLight.removeClass("off").addClass("active");
        }
        else if (greenLight.hasClass("active")) {
            greenLight.removeClass("active").addClass("off");
            yellowLight.removeClass("off").addClass("active");
        }
        else if (yellowLight.hasClass("active")) {
            yellowLight.removeClass("active").addClass("off");
            redLight.removeClass("off").addClass("active");
        }
    })
})
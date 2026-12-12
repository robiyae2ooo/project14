$(function(){
 $("#menuBtn").click(function(){ $("nav").toggleClass("open"); });
 $(".filter button").click(function(){ $(".filter button").removeClass("active"); $(this).addClass("active");
  var f=$(this).data("f"); if(f=="all") $(".card").show(); else { $(".card").hide(); $('.card[data-cat="'+f+'"]').show(); } });
 $(".more").click(function(){ $(this).siblings(".extra").slideToggle(); var t=$(this).text()=="Batafsil →"?"Yopish ↑":"Batafsil →"; $(this).text(t); });
 var liked=false; $("#likeBtn").click(function(){ liked=!liked; var c=parseInt($("#likeCount").text()); $("#likeCount").text(liked?c+1:c-1); });
});
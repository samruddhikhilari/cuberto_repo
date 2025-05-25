function homeTextLoader(){
    gsap.from("#center h1 span",{
    y:0,
    opacity:0,
    duration:1,
    stagger:.3,
    ease:Power4,
});

gsap.from("#herospan",{
    opacity:0,
    z:0,
    duration:1,
    delay:1.3,
});

gsap.to("#herospan",{
    delay:1.3,
    scale:1,
    opacity:1,
});

}
homeTextLoader();

Shery.mouseFollower({
  skew: true,
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  duration: .5,
});

Shery.imageMasker(".slide .img img", {
  mouseFollower: true,
  text: "Explore",
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  duration: 1,
});

Shery.makeMagnet(".slide img,i", {
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  duration: 1,
});

Shery.textAnimate("h3", {
  style: 1,
  y: 10,
  delay: 0.1,
  duration: 2,
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  multiplier: 0.1,
});

Shery.hoverWithMediaCircle("#center h1", {
  images: ["https://i.pinimg.com/736x/4e/d4/f7/4ed4f709a743dc0de76de58bbedad10d.jpg", "https://i.pinimg.com/736x/78/3c/16/783c16c44ca3146955b6bfa721d22795.jpg", "https://i.pinimg.com/736x/a8/c4/0a/a8c40a3b94e0dbaf04894d87bd201a0c.jpg"]
});

gsap.to("#fleftele",{
  y:"-300%",
  scrollTrigger:{
    trigger:"#images",
    start:"top top",
    endTrigger:"bottom bottom last",
    scrub:1,
    pin:true,
    debug:true,
  }
})


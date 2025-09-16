const clouds = [...document.querySelectorAll('.header__cloud')]
const boat = document.querySelector('.header__boat')

window.addEventListener('scroll',() => {

    clouds.forEach((cloud) => {

        console.log(this.scrollY);

        let speed = cloud.getAttribute("data-speed")

        cloud.style.transform = `translateX(${this.scrollY * speed}px)`

        speedBoat = boat.getAttribute("data-speed")

        boat.style.transform = `translateX(${this.scrollY * speedBoat}px)`

        console.log(speed);
    });
})
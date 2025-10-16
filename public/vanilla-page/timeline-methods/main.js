import { animate, createTimeline, utils } from 'https://esm.sh/animejs';


const whiteParameters = {
    // animatable properties
    x: 130
};

const redParameters = {
    // animatable properties
    x: 20
};

const purpleParameters = {
    // animatable properties
    x: 120
};

// first timeline
const firstTarget = '.white-ball';
const secondTarget = '.red-ball';
const thirdTarget = '.purple-ball';

const [$value] = utils.$('#value');


let loopingOne = 0;
const timelineOneParameter = {
    default: {
         // tween parameters
        ease: 'out(1)',
        // playback settings
        duration: 300
    },
    // playback settings
    autoplay: true,
    alternate: true,
    loop: 3,
    // callback
    onLoop: () => $value.textContent = ++loopingOne
}


createTimeline(timelineOneParameter)
    .add(firstTarget, whiteParameters)
    .add(secondTarget, redParameters)
    .add(thirdTarget, purpleParameters);

// second timeline

const firstTargetTwo = '.white-ball-2';
const secondTargetTwo = '.red-ball-2';
const thirdTargetTwo = '.purple-ball-2';

const [$valueTwo] = utils.$('#value-2');


let loopingTwo = 0;
const timelineTwoParameter = {
    default: {
         // tween parameters
        ease: 'out(1)',
        // playback settings
        duration: 300
    },
    // playback settings
    autoplay: true,
    alternate: true,
    loop: 3,
    delay: 1000,
    // callback
    onLoop: () => $valueTwo.textContent = ++loopingTwo
}
const firstAnimations = animate(firstTargetTwo, whiteParameters);
const secondAnimations = animate(secondTargetTwo, redParameters);
const thirdAnimations = animate(thirdTargetTwo, purpleParameters);
createTimeline(timelineTwoParameter).sync(firstAnimations).sync(secondAnimations).sync(thirdAnimations);


// third timeline
const firstTargetSquare = '.first-square';
const secondTargetSquare = '.second-square';
const thirdTargetSquare = '.third-square';

const fallingTimelineParameter = {
    default: {
        // tween parameters
        ease: 'out(1)',
        // playback settings
        duration: 1000
    },
    // playback settings
    autoplay: false
};

const firstSquareParameters = {
    // animatable properties
    y: 166
};

const secondSquareParameters = {
    // animatable properties
    y: 166
};

const thirdSquareParameters = {
    // animatable properties
    y: 166
};

function functionA() {
    const bubble = document.getElementById('bubble-white');
    const spark = document.getElementById('spark-white');
 
    bubble.classList.remove('invisible');
    bubble.classList.add('visible');

    spark.classList.remove('invisible');
    spark.classList.add('visible');

    setTimeout(() => {
        spark.classList.remove('visible');
        spark.classList.add('invisible');
    }, [500]);
}

function functionB() {
    const bubble = document.getElementById('bubble-red');
    const spark = document.getElementById('spark-red');
 
    bubble.classList.remove('invisible');
    bubble.classList.add('visible');

    spark.classList.remove('invisible');
    spark.classList.add('visible');

    setTimeout(() => {
        spark.classList.remove('visible');
        spark.classList.add('invisible');
    }, [500]);
}

function functionC() {
    const bubble = document.getElementById('bubble-purple');
    const spark = document.getElementById('spark-purple');
 
    bubble.classList.remove('invisible');
    bubble.classList.add('visible');

    spark.classList.remove('invisible');
    spark.classList.add('visible');

    setTimeout(() => {
        spark.classList.remove('visible');
        spark.classList.add('invisible');
    }, [500]);
}

const fallingTimeLine = createTimeline(fallingTimelineParameter)
    .add(firstTargetSquare, firstSquareParameters, 0)
    .call(functionA, '<')
    .add(secondTargetSquare, secondSquareParameters, 1000)
    .call(functionB, '<+=250')
    .call(functionC, '+=1000')
    .add(thirdTargetSquare, thirdSquareParameters, 2000);

const playButton = document.getElementById('play-button');

playButton.addEventListener('click', () => {
  fallingTimeLine.play();
});


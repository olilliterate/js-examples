function farewell(name) {
    return "Goodbye forever, " + name;
}

const farewellArrow = (name) => `Goodbye forever ${name}`;

function doomsDayClock(start, stop, final="Blastoff!!") {
    for (start; start >= stop; start--) {
        if (start === stop){
            console.log(final);
        }
        else {
            console.log(start);
        }
    }
}


doomsDayClock(10, -40);



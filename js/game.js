var canvas;
var context;
var timer;
var interval;

canvas = document.getElementById("canvas");
context = canvas.getContext("2d");

var player;

var hazards = [];
var items = [];

var score = 0;


// PLAYER
player = new GameObject();

player.width = 50;
player.height = 50;

player.x = canvas.width/2;
player.y = canvas.height - 25;

player.color = "yellow";


// CREATE OBJECTS
for(var i = 0; i < 5; i++)
{
    // HAZARDS
    hazards[i] = new GameObject();

    hazards[i].width = 40;
    hazards[i].height = 40;

    hazards[i].x = Math.random() * canvas.width;
    hazards[i].y = Math.random() * -500;

    hazards[i].vy = Math.random() * 5 + 2;

    hazards[i].color = "red";


    // ITEMS
    items[i] = new GameObject();

    items[i].width = 40;
    items[i].height = 40;

    items[i].x = Math.random() * canvas.width;
    items[i].y = Math.random() * -500;

    items[i].vy = Math.random() * 5 + 2;

    items[i].color = "green";
}


// TIMER
interval = 1000/60;
timer = setInterval(animate, interval);


// ANIMATE
function animate()
{
    context.clearRect(0,0,canvas.width,canvas.height);


    // PLAYER MOVEMENT
    if(a)
    {
        player.x -= 7;
    }

    if(d)
    {
        player.x += 7;
    }


    // KEEP PLAYER ON SCREEN
    if(player.left().x < 0)
    {
        player.x = player.width/2;
    }

    if(player.right().x > canvas.width)
    {
        player.x = canvas.width - player.width/2;
    }


    // OBJECT LOOP
    for(var i = 0; i < 5; i++)
    {
        // MOVE OBJECTS
        hazards[i].y += hazards[i].vy;

        items[i].y += items[i].vy;


        // RESET HAZARDS
        if(hazards[i].y > canvas.height)
        {
            hazards[i].y = -50;

            hazards[i].x = Math.random() * canvas.width;

            hazards[i].vy = Math.random() * 5 + 2;
        }


        // RESET ITEMS
        if(items[i].y > canvas.height)
        {
            items[i].y = -50;

            items[i].x = Math.random() * canvas.width;

            items[i].vy = Math.random() * 5 + 2;
        }


        // ITEM COLLISION
        if(items[i].hitTestObject(player))
        {
            score++;

            player.color = "green";

            setTimeout(resetColor, 500);

            items[i].y = -50;

            items[i].x = Math.random() * canvas.width;
        }


        // HAZARD COLLISION
        if(hazards[i].hitTestObject(player))
        {
            score = 0;

            player.color = "red";

            setTimeout(resetColor, 500);

            for(var j = 0; j < 5; j++)
            {
                hazards[j].y = -50;
                items[j].y = -50;

                hazards[j].x = Math.random() * canvas.width;
                items[j].x = Math.random() * canvas.width;
            }
        }


        // DRAW OBJECTS
        hazards[i].drawCircle();

        items[i].drawRect();
    }


    // DRAW PLAYER
    player.drawRect();


    // SCORE
    context.font = "bold 30px Arial";

    context.fillStyle = "black";

    context.fillText("Score: " + score, 20, 40);
}


// RESET COLOR
function resetColor()
{
    player.color = "black";
}
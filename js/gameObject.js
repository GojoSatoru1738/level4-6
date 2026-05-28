function GameObject()
{
    this.x = 0;
    this.y = 0;

    this.width = 50;
    this.height = 50;

    this.color = "black";

    this.vx = 0;
    this.vy = 0;


    this.drawRect = function()
    {
        context.save();

        context.fillStyle = this.color;

        context.fillRect(
            this.x - this.width/2,
            this.y - this.height/2,
            this.width,
            this.height
        );

        context.restore();
    }


    this.drawCircle = function()
    {
        context.save();

        context.fillStyle = this.color;

        context.beginPath();

        context.arc(
            this.x,
            this.y,
            this.width/2,
            0,
            Math.PI * 2
        );

        context.fill();

        context.restore();
    }


    this.left = function()
    {
        return this.x - this.width/2;
    }

    this.right = function()
    {
        return this.x + this.width/2;
    }

    this.top = function()
    {
        return this.y - this.height/2;
    }

    this.bottom = function()
    {
        return this.y + this.height/2;
    }


    this.hitTestObject = function(obj)
    {
        if(
            this.left() < obj.right() &&
            this.right() > obj.left() &&
            this.top() < obj.bottom() &&
            this.bottom() > obj.top()
        )
        {
            return true;
        }

        return false;
    }
}
# A small turtle module for the lesson editor. Python runs in the browser, so each move is
# printed as a line that starts with \x01, and python/turtleStage.ts draws it.
import math
_n = 0
def _e(*a):
    print("\x01" + "|".join([str(v) for v in a]))
class Turtle:
    def __init__(self, shape=None, visible=True):
        global _n
        _n = _n + 1
        self._id = _n
        self._x = 0.0
        self._y = 0.0
        self._h = 0.0
        self._d = True
        self._c = "black"
        self._f = "black"
        self._w = 2
        _e("N", self._id)
    def _go(self, x, y):
        _e("L" if self._d else "M", self._id, self._x, self._y, x, y, self._c, self._w)
        self._x = x
        self._y = y
    def forward(self, n):
        r = math.radians(self._h)
        self._go(self._x + math.cos(r) * n, self._y + math.sin(r) * n)
    def backward(self, n):
        self.forward(-n)
    def right(self, a):
        self.left(-a)
    def left(self, a):
        self._h = (self._h + a) % 360
        _e("H", self._id, self._h)
    def setheading(self, a):
        self._h = a % 360
        _e("H", self._id, self._h)
    def goto(self, x, y=None):
        if y is None:
            x, y = x
        self._go(float(x), float(y))
    def setx(self, x):
        self.goto(x, self._y)
    def sety(self, y):
        self.goto(self._x, y)
    def home(self):
        self.goto(0, 0)
        self.setheading(0)
    def circle(self, r, extent=360, steps=None):
        n = steps or 24
        a = extent / n
        s = 2 * r * math.sin(math.radians(a / 2))
        self._h = self._h + a / 2
        for i in range(n):
            self.forward(s)
            self._h = self._h + a
        self._h = (self._h - a / 2) % 360
        _e("H", self._id, self._h)
    def penup(self):
        self._d = False
    def pendown(self):
        self._d = True
    def isdown(self):
        return self._d
    def pensize(self, w=None):
        if w is None:
            return self._w
        self._w = w
    def color(self, c, f=None):
        self._c = c
        self._f = f or c
        _e("C", self._id, self._c)
    def pencolor(self, c):
        self._c = c
    def fillcolor(self, c):
        self._f = c
    def begin_fill(self):
        _e("B", self._id, self._x, self._y)
    def end_fill(self):
        _e("F", self._id, self._f)
    def dot(self, size=8, c=None):
        _e("D", self._id, self._x, self._y, size, c or self._c)
    def write(self, text, *a, **k):
        _e("W", self._id, self._x, self._y, self._c, str(text).replace("|", "/"))
    def speed(self, s=None):
        if s is not None:
            _e("S", s)
    def hideturtle(self):
        _e("V", self._id, 0)
    def showturtle(self):
        _e("V", self._id, 1)
    def shape(self, s=None):
        pass
    def clear(self):
        _e("X")
    def reset(self):
        _e("X")
        self._x = 0.0
        self._y = 0.0
        self._h = 0.0
    def xcor(self):
        return self._x
    def ycor(self):
        return self._y
    def position(self):
        return (self._x, self._y)
    def heading(self):
        return self._h
    def distance(self, x, y=0):
        return math.sqrt((x - self._x) ** 2 + (y - self._y) ** 2)
    fd = forward
    bk = backward
    back = backward
    rt = right
    lt = left
    up = penup
    down = pendown
    pu = penup
    pd = pendown
    width = pensize
    setpos = goto
    setposition = goto
    seth = setheading
    pos = position
    ht = hideturtle
    st = showturtle
Pen = Turtle
class _Screen:
    def bgcolor(self, c):
        _e("G", c)
    def title(self, t):
        pass
    def setup(self, *a, **k):
        pass
    def tracer(self, *a):
        pass
    def update(self):
        pass
    def mainloop(self):
        pass
    def exitonclick(self):
        pass
def Screen():
    return _Screen()
def bgcolor(c):
    _e("G", c)
def done():
    pass
def mainloop():
    pass
_t = [None]
def _q():
    if _t[0] is None:
        _t[0] = Turtle()
    return _t[0]
def forward(*a):
    return _q().forward(*a)
def backward(*a):
    return _q().backward(*a)
def right(*a):
    return _q().right(*a)
def left(*a):
    return _q().left(*a)
def goto(*a):
    return _q().goto(*a)
def circle(*a):
    return _q().circle(*a)
def penup(*a):
    return _q().penup(*a)
def pendown(*a):
    return _q().pendown(*a)
def pensize(*a):
    return _q().pensize(*a)
def color(*a):
    return _q().color(*a)
def begin_fill(*a):
    return _q().begin_fill(*a)
def end_fill(*a):
    return _q().end_fill(*a)
def dot(*a):
    return _q().dot(*a)
def speed(*a):
    return _q().speed(*a)
def hideturtle(*a):
    return _q().hideturtle(*a)
def home(*a):
    return _q().home(*a)
def setheading(*a):
    return _q().setheading(*a)
def write(*a):
    return _q().write(*a)
def clear(*a):
    return _q().clear(*a)
fd = forward
rt = right
lt = left

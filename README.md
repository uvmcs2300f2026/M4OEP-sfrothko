# Graphics-Starter

Are you ready for your first C++ graphics program?!

More in depth information can be found with the included [docs](doc/Home.md).

## Quick Start (CLion)
Dependency management has moved from git submodules to CMake's `FetchContent`. All you need to do is build/run the program and CMake will automatically pull the required dependencies, compile them, and link them with the program!

CLion should automatically detect the `CMakeLists.txt` file and configure the project for your machine, enabling you to run the executable as you would in any other project.

## Manual Building in CLI (VSCode and Other Code Editors)
For those who prefer to build the project manually using CMake, perhaps when utilizing a different IDE or when building on a remote machine, the following commands will guide you through the process. First, create a build directory to house all the build files, then invoke CMake to generate these files, and finally, build the project using `make`.

You can specify the target project to build using the `DB_TARGET` flag after `cmake ..`. By default, our `CMakeLists.txt` utilizes the `src` folder, which contains all the necessary project files.

### Windows
Building the project on Windows requires a different approach. You have the option of building with either MSVC or GCC (the latter being recommended). If you choose GCC, you will need a minimal GNU environment like MinGW or Cygwin. Below, we provide examples for both MSVC and MinGW’s GCC.

#### MinGW Build (GCC)
Use the `-G` flag to specify the type of build files CMake should generate. In this case, we want MinGW Makefiles. Note that if you have Visual Studio installed, the `make` command might default to MSVC, so we use `mingw32-make` instead.
```sh
mkdir build
cd build
cmake -G "MinGW Makefiles" ..
mingw32-make
./graphics
```

#### MSVC Build (Visual Studio)
```sh
mkdir build
cd build
cmake ..
cmake --build .
./graphics
```

### Mac OS
```sh
mkdir -p build 
cd build/
cmake .. # Optional: -DB_TARGET=src
make
```

### Linux
The instructions for Linux are identical to those for Mac OS, although you might need to install additional packages depending on your distribution.

#### Debian/Ubuntu: `sudo apt-get install libglfw3-dev libx11-dev libxrandr-dev libxi-dev libgl1-mesa-dev`
#### Fedora: `sudo dnf install glfw-devel libX11-devel libXrandr-devel libXi-devel mesa-libGL-devel`
#### Arch: `sudo pacman -S glfw-x11 libx11 libxrandr libxi mesa`


# Graphics Window

Congratulations, you have run your first graphics program! It is appropriately a black box, since the code should be unknown to you.

C++ is the most commonly used language for writing game engines. 

For this module, we will be utilizing three libraries: GLFW, GLAD, and GLM.
- **GLFW**: A library that provides functionalities for creating windows, contexts, and managing input. It is commonly used in graphics programming to create a window, handle keyboard/mouse input, and manage other OS-level interactions.
- **GLAD**: A loader library that manages OpenGL function pointers. Since OpenGL is a driver-level API, the functions are not directly exposed to the application. GLAD helps in loading and setting up these function pointers so that OpenGL functions can be used directly in the program.
- **GLM**: A mathematics library designed for graphics programming. It provides various types of mathematical objects such as vectors and matrices, as well as a suite of functions to perform transformations and operations on these objects. GLM is used for operations like translations, rotations, scaling, projections, etc., in 3D space.

Read through the following files. Don't worry too much about the others, we will be working with them soon! 
- [x] `src/engine.h`
- [x] `src/engine.cpp`
- [x] `src/shapes/shape.h`
- [x] `src/shapes/shape.cpp`
- [x] `src/shapes/rect.h`
- [x] `src/shapes/rect.cpp`


### Start by creating a square with the following code.
```C++
// Put this line in initShapes in engine.cpp
shapes.push_back(make_unique<Rect>(shapeShader, vec2(width / 2, height /2), vec2(300,300), color(1,1,1,1)));
```

### Let's try updating our shape!
```C++
    // Put this code at the end of processInput in engine.cpp
    float speed = 200.0f * deltaTime;
    if (keys[GLFW_KEY_UP]) shapes[0]->moveY(speed);
    if (keys[GLFW_KEY_DOWN]) shapes[0]->moveY(-speed);
    if (keys[GLFW_KEY_LEFT]) shapes[0]->moveX(-speed);
    if (keys[GLFW_KEY_RIGHT]) shapes[0]->moveX(speed);
```
```C++
    // Put this code in update in engine.cpp
    float scale = (sin(currentFrame) + 1.0) / 2.0;  // Varies between 0 and 1
    shapes[0]->setSize(vec2(300 * scale, 300 * scale));
```
```C++
    // Put this code in update in engine.cpp
    shapes[0]->rotateShape(90.0f, 0.01);
```
```C++
    // Put this code in update in engine.cpp
    float phaseAngle = currentFrame * 1.5f; // You can adjust this value to make the colors change faster or slower
    float red   = sin(phaseAngle + 0) * 0.5f + 0.5f; // 0 degrees out of phase
    float green = sin(phaseAngle + 2.0f * M_PI / 3.0f) * 0.5f + 0.5f;  // 120 degrees out of phase
    float blue  = sin(phaseAngle + 4.0f * M_PI / 3.0f) * 0.5f + 0.5f;  // 240 degrees out of phase
    shapes[0]->setColor(vec4(red, green, blue, 1.0f));
```

## Answer the following questions in your branch's README file.

1. Change the `width` and `height` in `engine.h`.
    - What changes when you run the program?
         The window gets bigger or smaller by that many pixels in the width and height direction.
   
2. Go to `render` in `engine.cpp`. Change the first three arguments in `glClearColor`.
    - What changed?
         The background color!
    - What values make it gray?
         When the first three values equal each other and are not 0 or 1.
    - What values make it yellow?
         1,1,0
3. Comment out the first two lines of code in `render` (`glClearColor` and `glClear`).
    - What happens to the output?
         The previous frames are never cleared and it looks really cool!
4. Go to `initShapes` and change the `vec2` parameter, `pos`, representing its position, to `vec2(0,0)`
    - What happens to the shape?
         It starts centered in the lower left corner of the screen.
    - Where is `pos` relative to the shape?  
         The center of the shape
    - Where is (0,0) in the window?  
         position starts in the lower left corner, so we can think of this like quadrant I of x/y coordinate space.
5. Change the title of the window from "engine" to "Spinning Square!".
    - What function sets this?
         glfwCreateWindow()
6. Go to the top of the `update` method in `engine.cpp`.
    - What does `deltaTime` represent?
         the time between the current frame and the previous frame.
    - What does `glfwGetTime` return?
         the elapsed time since GLFW was initialized in seconds.
7. Revisit the call to `rotateShape` in the update method.
    - What happens when you change the first argument to `-90.0f`?
         the square spins counter-clockwise instead of clockwise.
8. Check out the `setUniforms` method in `shape.cpp`.
    - How do we update the position and color of the shape?
         through a translation matrix and a color vector.
    - What matrix is used to transform the object's vertices from world space to camera (view) space?
         the view matrix
    - Go back to `render` in `engine.cpp`. What happens if you don't call `setUniforms`? How is the rectangle drawn?
        black screen... i think the rectangle just ist drawn?
9. Glance through `rect.cpp` again. 
    - How is a rectangle drawn? As one quadrilateral? Two triangles?
        Two triangles.
    - How can you tell?
      indices.insert says first and second triangle in the comments.
Now go to the GitHub page for this repository and read through the materials in the `doc` folder. This will go more in-depth into the graphics setup.

Once you've had a good introduction, complete the activity on Gradescope. This one will be different because when you answer a question correctly, an explanation box will appear that expands on the answer.

I hope you've had a good introduction to C++ graphics!

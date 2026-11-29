#version 330 core

in vec2 uv;
out vec4 FragColor;

uniform sampler2D texture;

void main()
{
    float v = texture(texture, uv).r;
    FragColor = vec4(v, v, v, 1.0);
}
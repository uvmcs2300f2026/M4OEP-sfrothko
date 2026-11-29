#version 330 core

in vec2 uv;
out vec4 FragColor;

uniform sampler2D tex;
uniform float maxValue;

void main() {
    float count = texture(tex, uv).r;
    // normalized value
    float normalized = log(1.0 + count) / log(1.0 + maxValue);
    FragColor = vec4(normalized, normalized, normalized, 1.0);
}
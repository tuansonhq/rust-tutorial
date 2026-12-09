// @expect compile_fail E0277
fn to_celsius(fahrenheit: f64) -> f64 {
    (fahrenheit - 32) * 5.0 / 9.0
}

fn main() {
    for fahrenheit in [32.0, 212.0] {
        println!("{fahrenheit}°F = {}°C", to_celsius(fahrenheit));
    }
}

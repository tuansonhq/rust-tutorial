// @expect ok
fn to_celsius(fahrenheit: f64) -> f64 {
    (fahrenheit - 32.0) * 5.0 / 9.0
}

fn main() {
    for fahrenheit in [32.0, 212.0] {
        println!("{fahrenheit}°F = {}°C", to_celsius(fahrenheit));
    }
}

// @expect ok
fn main() {
    let f = to_fahrenheit(30.0);
    println!("30°C = {f}°F");
}

fn to_fahrenheit(celsius: f64) -> f64 {
    celsius * 1.8 + 32.0
}

// @expect ok
fn main() {
    let health: u8 = 20;
    let damage: u8 = 30;
    let health = health.saturating_sub(damage);
    println!("Máu còn {health}");
}

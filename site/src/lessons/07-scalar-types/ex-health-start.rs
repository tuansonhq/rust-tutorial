// @expect compile_fail
fn main() {
    let health: u8 = 20;
    let damage: u8 = 30;
    let health = health - damage;
    println!("Máu còn {health}");
}

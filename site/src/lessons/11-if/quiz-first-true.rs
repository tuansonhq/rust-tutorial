// @expect ok
fn main() {
    let number = 15;

    if number % 5 == 0 {
        println!("A");
    } else if number % 3 == 0 {
        println!("B");
    } else {
        println!("C");
    }
}

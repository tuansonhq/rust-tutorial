// @expect ok
fn main() {
    let number = 6;

    if number % 4 == 0 {
        println!("number chia hết cho 4");
    } else if number % 3 == 0 {
        println!("number chia hết cho 3");
    } else if number % 2 == 0 {
        println!("number chia hết cho 2");
    } else {
        println!("number không chia hết cho 4, 3 hay 2");
    }
}

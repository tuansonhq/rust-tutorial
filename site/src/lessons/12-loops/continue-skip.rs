// @expect ok
fn main() {
    for number in 1..6 {
        if number == 3 {
            continue;
        }
        println!("{number}");
    }
}

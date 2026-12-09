// @expect ok
fn main() {
    let x = 3;
    let x = x * 2;

    {
        let x = x + 1;
        println!("{x}");
    }

    println!("{x}");
}

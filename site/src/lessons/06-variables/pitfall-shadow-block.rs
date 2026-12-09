// @expect ok
fn main() {
    let total = 10;

    {
        let total = total + 5;
        println!("Trong khối: {total}");
    }

    println!("Ngoài khối: {total}");
}

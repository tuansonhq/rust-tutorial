// @expect ok
fn main() {
    let points = 10;

    {
        let points = points * 2;
        println!("Trong khối: {points}");
    }

    println!("Ngoài khối: {points}");
}

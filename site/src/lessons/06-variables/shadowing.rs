// @expect ok
fn main() {
    let x = 5;

    let x = x + 1;

    {
        let x = x * 2;
        println!("Giá trị của x trong khối con là: {x}");
    }

    println!("Giá trị của x là: {x}");
}

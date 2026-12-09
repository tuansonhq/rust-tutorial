// @expect ok
fn main() {
    let a = [10, 20, 30, 40, 50];
    let mut index = 0;

    while index < 5 {
        println!("giá trị là: {}", a[index]);

        index += 1;
    }
}

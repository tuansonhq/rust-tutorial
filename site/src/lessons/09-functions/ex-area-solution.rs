// @expect ok
fn main() {
    let area = rectangle_area(5, 3);
    println!("Diện tích: {area}");
}

fn rectangle_area(width: u32, height: u32) -> u32 {
    width * height
}

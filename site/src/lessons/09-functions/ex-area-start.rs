// @expect compile_fail E0061
fn main() {
    let area = rectangle_area(5);
    println!("Diện tích: {area}");
}

fn rectangle_area(width: u32, height: u32) -> u32 {
    width * height
}

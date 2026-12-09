// @expect compile_fail E0308
fn main() {
    let info = ("Minh", 25, "Hà Nội");
    let (name, age) = info;
    println!("{name}, {age} tuổi");
}

// @expect ok
fn main() {
    let info = ("Minh", 25, "Hà Nội");
    let (name, age, city) = info;
    println!("{name}, {age} tuổi, sống ở {city}");
}

// @expect compile_fail E0382
fn main() {
    let point = (1, 2);
    let copied = point;
    println!("{:?} {:?}", point, copied);

    let person = (30, String::from("Lan"));
    let moved = person;
    println!("{:?} {:?}", person, moved);
}

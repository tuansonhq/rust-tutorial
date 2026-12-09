// @expect compile_fail E0384
fn main() {
    let counter = 0;

    while counter < 3 {
        println!("{counter}");
        counter += 1;
    }
}

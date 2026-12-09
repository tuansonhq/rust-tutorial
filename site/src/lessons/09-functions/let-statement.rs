// @expect compile_fail
fn main() {
    let x = (let y = 6);
}

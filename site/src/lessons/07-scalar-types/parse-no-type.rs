// @expect compile_fail E0284
fn main() {
    let guess = "42".parse().expect("Không phải số!");
}

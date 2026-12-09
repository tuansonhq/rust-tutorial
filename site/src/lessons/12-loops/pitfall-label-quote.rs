// @expect compile_fail
fn main() {
    counting_up: loop {
        loop {
            break counting_up;
        }
    }
}

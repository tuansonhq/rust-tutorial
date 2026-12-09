// @expect compile_fail E0571
fn main() {
    let mut counter = 0;

    let result = while counter < 10 {
        counter += 1;
        if counter == 5 {
            break counter * 2;
        }
    };

    println!("Kết quả là {result:?}");
}

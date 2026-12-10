# An explicit 21-AND function

For input Hamming weight in {3, 6, 7, 9, 10, 12}, output 1; otherwise output 0. On the 30-word schedule in verify_encoders.cjs take a,b,c,d,e of respective weights 1,2,4,8,8, with the marked weight-eight wire as d. Decode as follows:

    g1 = b AND d
    g2 = (a XOR b XOR c) AND (a XOR e)
    g3 = (a XOR c XOR g1) AND (a XOR b XOR c XOR d XOR e XOR g2)
    out = a XOR c XOR g1 XOR g2 XOR g3

The checker verifies the result on all 4,194,304 inputs and separately verifies the two encoder images. The decoder enumerator also checks that this target needs three ANDs on the 30-word image but is absent at that budget on the 31-word image.

The all-variable monomial's algebraic-normal-form coefficient is the XOR over all input rows. By Lucas's theorem the odd binomial coefficients in row 22 occur at weights 0, 2, 4, 6, 16, 18, 20, 22. Only weight 6 is among the accepted weights, so the function has degree 22. The degree-minus-one lower bound cited by Brandão et al. therefore shows that 21 ANDs is optimal even without architecture restrictions **for this one function**. This does not establish the maximum over all symmetric functions or claim a first exact result for this particular target.

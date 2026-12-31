import LeanCAP.Spectral
open LeanCAP.Spectral
namespace GlobalCheck
set_option maxHeartbeats 4000000
noncomputable section
def f0 (x0 x1 : ℝ) : ℝ := (-1)*x0^1 + (-1)*x1^1
def f1 (x0 x1 : ℝ) : ℝ := (1)*x0^1 + (-1)*x1^1
def Equilibrium : Prop := f0 (0) (0) = 0 ∧ f1 (0) (0) = 0
def Jacobian : Prop := ∀ (d0 d1 : ℝ),
  HasDerivAt (fun t : ℝ => f0 ((0)+t*d0) ((0)+t*d1)) ((-1)*d0 + (-1)*d1) 0 ∧
  HasDerivAt (fun t : ℝ => f1 ((0)+t*d0) ((0)+t*d1)) ((1)*d0 + (-1)*d1) 0
theorem equilibrium : Equilibrium := by norm_num [Equilibrium, f0, f1]
theorem jacobian : Jacobian := by
  intro d0 d1
  have dx0 := (hasDerivAt_const (0:ℝ) (0:ℝ)).add ((hasDerivAt_id' (0:ℝ)).mul_const d0)
  have dx1 := (hasDerivAt_const (0:ℝ) (0:ℝ)).add ((hasDerivAt_id' (0:ℝ)).mul_const d1)
  refine ⟨?_, ?_⟩
  · convert (((hasDerivAt_const (0:ℝ) (-1:ℝ)).mul (dx0.pow 1)).add ((hasDerivAt_const (0:ℝ) (-1:ℝ)).mul (dx1.pow 1))) using 1 <;> simp [Pi.pow_apply] <;> ring
  · convert (((hasDerivAt_const (0:ℝ) (1:ℝ)).mul (dx0.pow 1)).add ((hasDerivAt_const (0:ℝ) (-1:ℝ)).mul (dx1.pow 1))) using 1 <;> simp [Pi.pow_apply] <;> ring
def P := det2 ((-1)+(0)) ((-1)+(0)) ((1)+(0)) ((-1)+(0))
theorem characteristic : P = quad (2) (2) := by
  funext z; unfold P det2 quad; push_cast; ring
theorem spectral : Stable P := by
  rw [characteristic]
  apply quadraticStrict <;> norm_num
theorem result : Equilibrium ∧ Jacobian ∧ Stable P :=
  ⟨equilibrium, jacobian, spectral⟩
#print axioms result
end
end GlobalCheck

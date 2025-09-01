Shamir's Secret Sharing Implementation


Overview
This project implements Shamir's Secret Sharing scheme to reconstruct a polynomial from given roots and find the secret (constant term).
Problem Description
Given n points (roots) where each point has:

An x-coordinate (key like "1", "2", "3", etc.)
A y-coordinate (value in a specific base)
We need k points to reconstruct a polynomial of degree m = k-1
The secret is the constant term of the polynomial (value at x=0)

Algorithm

Base Conversion: Convert all values from their given bases to decimal
Point Selection: Use the first k points for reconstruction
Lagrange Interpolation: Calculate the polynomial's constant term using the formula:


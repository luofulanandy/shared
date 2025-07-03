$branches = @(
    "j1y.top"
    # "j1x.top"
    # "j1w.top"
    # "j1u.top"
    # "j1t.top"
    # "j1s.top"
    # "j1r.top"
    # "j1q.top"
    # "j1p.top"
    # "j1o.top"
    # "j1j.top"
    # "j1n.top"
)

foreach ($branch in $branches) {
    git branch $branch
}

# foreach ($branch in $branches) {
#     git branch -D $branch
# }

Write-Host "Branches created:"
git branch 
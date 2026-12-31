_devclub_complete() {
  local cur prev cmd
  COMPREPLY=()
  cur="${COMP_WORDS[COMP_CWORD]}"
  prev=""
  if [ "${COMP_CWORD}" -gt 0 ]; then
    prev="${COMP_WORDS[COMP_CWORD-1]}"
  fi

  local top="help version doctor admin projects members events resources newsletter faq web repo completion"
  local panels="admin about projects events resources terminal community newsletter cloud faq trash"
  local repo_cmds="status setup dev check build test"

  if [ "${COMP_CWORD}" -eq 1 ]; then
    COMPREPLY=( $(compgen -W "${top} --base-url --timeout --json --no-color --verbose --help --version" -- "${cur}") )
    return 0
  fi

  cmd="${COMP_WORDS[1]}"
  case "${cmd}" in
    projects|members|events|resources|newsletter|faq)
      if [ "${COMP_CWORD}" -eq 2 ]; then
        COMPREPLY=( $(compgen -W "list show" -- "${cur}") )
      else
        COMPREPLY=( $(compgen -W "--query --category --json" -- "${cur}") )
      fi
      ;;
    web)
      if [ "${COMP_CWORD}" -eq 2 ]; then
        COMPREPLY=( $(compgen -W "open" -- "${cur}") )
      elif [ "${prev}" = "open" ] || [ "${COMP_CWORD}" -eq 3 ]; then
        COMPREPLY=( $(compgen -W "${panels}" -- "${cur}") )
      fi
      ;;
    repo)
      if [ "${COMP_CWORD}" -eq 2 ]; then
        COMPREPLY=( $(compgen -W "${repo_cmds}" -- "${cur}") )
      fi
      ;;
    completion)
      if [ "${COMP_CWORD}" -eq 2 ]; then
        COMPREPLY=( $(compgen -W "bash" -- "${cur}") )
      fi
      ;;
  esac
  return 0
}

complete -F _devclub_complete devclub

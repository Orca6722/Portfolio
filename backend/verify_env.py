import os
import sys

def check_env_vars():
    required_vars = [
        "POSTGRES_SERVER",
        "POSTGRES_USER",
        "POSTGRES_PASSWORD",
        "POSTGRES_DB",
        "SECRET_KEY",
        "FIRST_SUPERUSER",
        "FIRST_SUPERUSER_PASSWORD",
    ]

    print("Checking environment variables...")
    missing_vars = []
    
    for var in required_vars:
        value = os.getenv(var)
        if not value:
            missing_vars.append(var)
            print(f"❌ {var} is missing or empty")
        else:
            # Mask sensitive values
            if "PASSWORD" in var or "KEY" in var:
                masked_value = value[:2] + "****" + value[-2:] if len(value) > 4 else "****"
                print(f"✅ {var} is set (value: {masked_value})")
            else:
                print(f"✅ {var} is set (value: {value})")

    if missing_vars:
        print(f"\n❌ Error: The following environment variables are missing: {', '.join(missing_vars)}")
        sys.exit(1)
    else:
        print("\n✅ All required environment variables are set.")
        sys.exit(0)

if __name__ == "__main__":
    check_env_vars()
